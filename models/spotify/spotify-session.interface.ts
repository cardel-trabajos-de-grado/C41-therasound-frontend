import { ISpotifyProfileReq } from "./requests";

export interface ISpotifySession {
  access_token: string;
  refresh_token: string;
  expires_at: number;
  profile: ISpotifyProfileReq;
}
