export const defaultFilterState = {
    category: null,
    dateRange: null,
    urgentOnly: false,
    pinnedOnly: false
};

export function createFilterState(overrides = {}) {
    return {
        ...defaultFilterState,
        ...overrides,
    };
}