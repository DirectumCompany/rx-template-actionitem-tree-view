import * as icons from '../resources/action-icons-index';
import type { StatusKey, IStatusStyle } from '../controls/tree/types';

export const INTEGRATION_SERVICE_URL_SETTING_KEY = "INTEGRATION_SERVICE_URL";
export const INTEGRATION_SERVICE_ODATA_ENDPOINT = "OData";

export const STATUS_CONFIG: Record<StatusKey, IStatusStyle> = {
  Completed: {
    icon: icons.done,
  },
  InProcess: {
    icon: null,
  },
  InProcessCurrent: {
    icon: icons.inProgress,
  },
  Aborted: {
    icon: icons.abort,
  },
};