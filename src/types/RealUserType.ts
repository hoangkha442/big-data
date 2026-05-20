export interface DataRequestType {
  projectId: number;
  sessionId: string;
  userUuid: string;
  userId: string;
  userOs: string;
  userBrowser: string;
  userDevice: string;
  userCountry: string;
  startTs: number;
  duration: number;
  eventsCount: number;
  pagesCount: number;
  errorsCount: number;
}
