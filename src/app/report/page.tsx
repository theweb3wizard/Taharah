import ReportView from "./ReportView";
import { Header } from "@/components/layout/Header";

export default function ReportPage() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <Header />
      <main className="flex-1">
        <ReportView />
      </main>
    </div>
  );
}
