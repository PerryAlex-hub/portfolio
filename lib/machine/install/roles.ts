import type { Installer } from "../core/part";
import { runAcross } from "../core/route";

export const installRoles: Installer = ({ thread, edge }, roles) => {
  roles.forEach(({ y, height }) => runAcross(thread, y - height / 2, edge));
  return [];
};
