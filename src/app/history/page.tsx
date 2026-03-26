import HistoryView from "./HistoryView";
import { Header } from "@/components/layout/Header";

export default function HistoryPage() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <Header />
      <main className="flex-1">
        <HistoryView />
      </main>
    </div>
  );
}
