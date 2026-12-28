import { HomeClient } from "@/components/HomeClient";
import { buildHomeViewData } from "@/lib/home-view";

export default function HomePage() {
  const data = buildHomeViewData();
  return <HomeClient data={data} />;
}
