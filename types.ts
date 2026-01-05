
export interface GuestInfo {
  name: string;
}

export interface Wish {
  id: string;
  name: string;
  message: string;
  date: string;
}

export enum InvitationSection {
  COVER = 'cover',
  PROFILE = 'profile',
  EVENT = 'event',
  WISHLIST = 'wishlist',
  RSVP = 'rsvp'
}
