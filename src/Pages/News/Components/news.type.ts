export type TGovernmentNewsForm = {
  id?: number;
  published_at: Date;
  title: string;
  content: string;
  featured_image: File;
  governorate_name: string;
};

export type TEmirateNewsForm = {
  id?: number;
  published_at: Date;
  title: string;
  content: string;
  featured_image: File;
};

export type TNewsType = "governorate" | "emirate";
