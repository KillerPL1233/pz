from rest_framework import generics
from rest_framework.exceptions import ValidationError

from .models import Institution
from .serializers import InstitutionSerializer
from .geocode import geocode_city
from .geo import haversine_km, bounding_box
from rest_framework.views import APIView
from rest_framework.response import Response



class BaseInstitutionListView(generics.ListAPIView):
    serializer_class = InstitutionSerializer
    institution_type = None  # ustawiane w klasach dziedziczących

    def get_queryset(self):
        if not self.institution_type:
            raise RuntimeError("institution_type nie ustawiony")

        qs = Institution.objects.filter(type=self.institution_type).order_by("name")

        city = (self.request.query_params.get("city") or "").strip()
        radius_km = self.request.query_params.get("radius_km")

        # Brak filtrów -> standardowa lista jak wcześniej
        if not city and not radius_km:
            return qs

        # Jeśli ktoś poda jedno bez drugiego -> błąd
        if not city:
            raise ValidationError({"city": "Podaj miasto"})
        if not radius_km:
            raise ValidationError({"radius_km": "Podaj promień w km"})

        try:
            radius_km = float(radius_km)
        except ValueError:
            raise ValidationError({"radius_km": "Promień musi być liczbą"})

        if radius_km <= 0 or radius_km > 500:
            raise ValidationError({"radius_km": "Promień musi być w zakresie 1-500 km"})

        city_point = geocode_city(city)
        if not city_point:
            raise ValidationError({"city": "Nie znaleziono miasta"})

        city_lat, city_lon = city_point

       
        min_lat, max_lat, min_lon, max_lon = bounding_box(city_lat, city_lon, radius_km)
        candidates = qs.filter(
            latitude__isnull=False,
            longitude__isnull=False,
            latitude__gte=min_lat, latitude__lte=max_lat,
            longitude__gte=min_lon, longitude__lte=max_lon,
        ).only("id", "latitude", "longitude")

        ids = []
        for inst in candidates:
            if haversine_km(city_lat, city_lon, inst.latitude, inst.longitude) <= radius_km:
                ids.append(inst.id)

        return qs.filter(id__in=ids)


class ODNListView(BaseInstitutionListView):
   
    institution_type = "ODN"


class KOListView(BaseInstitutionListView):
   
    institution_type = "KO"
    
class InstitutionCitiesView(APIView):
    def get(self, request):
        inst_type = request.query_params.get("type") 

        qs = Institution.objects.exclude(city__isnull=True).exclude(city__exact="")

        if inst_type:
            qs = qs.filter(type=inst_type)

        cities = (qs.values_list("city", flat=True)
                    .distinct()
                    .order_by("city"))

        return Response(list(cities))
