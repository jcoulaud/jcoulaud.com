import { analytics } from "./analytics";
import { eggs } from "./eggs";
import { navigation } from "./navigation";
import { preview } from "./preview";
import { theme } from "./theme";
import { views } from "./views";

export function mount() {
  theme();
  views();
  preview();
  navigation();
  eggs();
  analytics();
}
