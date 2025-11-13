export type OfferActions = {
  is_viewable?: boolean;
};

export type OfferDateInfo = {
  timestamp: number;
  string: string;
  human: string;
  date: string;
  time: string;
};

export type OfferMedia = {
  id: number;
  file_name: string;
  name: string;
  extension: string;
  mime_type: string;
  url: string;
};

export type OfferListItem = {
  id: number;
  title: string;
  description: string;
  discount: number;
  expired_at: OfferDateInfo;
  rate?: number;
  actions?: OfferActions;
};

export type OffersCounts = {
  total: number;
  discount: number;
  special: number;
};

export type OffersListResponse = {
  counts: OffersCounts;
  offers: OfferListItem[];
};

export type OffersMeta = {
  current_page: number;
  last_page: number;
  total: number;
  per_page: number;
};

export type OfferDetails = OfferListItem & {
  location?: string;
  phone?: string;
  terms_and_conditions?: string[];
  featured_image?: OfferMedia;
  qr_code?: OfferMedia;
};

export type OffersIndexResponse = {
  success: boolean;
  code: number;
  message: string;
  data: OffersListResponse;
  meta: OffersMeta;
};

