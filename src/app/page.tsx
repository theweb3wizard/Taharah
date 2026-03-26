import MainLayout from "@/components/layout/MainLayout";
import { Header } from "@/components/layout/Header";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <Header />
      <MainLayout />
    </div>
  );
}
