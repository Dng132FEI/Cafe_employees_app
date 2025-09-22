
export type Cafe = {
    cafeId: string;
    name: string;
    description: string;
    location: string;
    logo: string;
    logoFileName: string;
};

export type CafeRequest = Omit<Cafe, "cafeId">;

export type DBCafe = {
    id: string;
    name: string;
    description: string;
    location: string;
    logo: string;
    logo_file_name: string;
};