export interface TableColumn {
    key: string;
    label: string;
    sortable?: boolean;
    hidden?: boolean;
}

export interface TableSearch {
    key: string;
    placeholder: string;
}
