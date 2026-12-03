import {
  BooksIcon,
  BuildingsIcon,
  CalendarCheckIcon,
  ChalkboardTeacherIcon,
  ChartLineUpIcon,
  CoinsIcon,
  CompassIcon,
  StudentIcon,
  TreeStructureIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import { warnaMateri } from "@/content/tema";

const icons: Record<string, typeof BooksIcon> = {
  "pengertian-manajemen-pendidikan": CompassIcon,
  "perencanaan-pendidikan": CalendarCheckIcon,
  pengorganisasian: TreeStructureIcon,
  "kepemimpinan-pendidikan": ChalkboardTeacherIcon,
  "pengelolaan-sdm": UsersThreeIcon,
  "manajemen-peserta-didik": StudentIcon,
  "sarana-prasarana": BuildingsIcon,
  "pengelolaan-keuangan": CoinsIcon,
  "evaluasi-dan-mutu": ChartLineUpIcon,
};

export default function MateriIcon({ slug, size = 44 }: { slug: string; size?: number }) {
  const Icon = icons[slug] ?? BooksIcon;
  return (
    <span className="app-icon" style={{ width: size, height: size, borderRadius: size * 0.28, background: warnaMateri[slug] }} aria-hidden="true">
      <Icon size={size * 0.54} weight="fill" />
    </span>
  );
}
