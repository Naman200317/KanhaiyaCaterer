import AiMenuPlanner from "@/components/ai-menu-planner";

export const metadata = {
  title: "AI Catering Menu Planner | Kanhaiya Caterers",
  description: "Get personalized AI-powered menu recommendations for your wedding or event with Kanhaiya Caterers.",
};

export default function AiPlannerPage() {
  return (
    <div className="pt-20">
      <AiMenuPlanner />
    </div>
  );
}
