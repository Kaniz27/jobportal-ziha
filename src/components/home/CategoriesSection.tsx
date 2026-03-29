import {
  Code2,
  Megaphone,
  PieChart,
  MessageCircleMore,
  TrendingUp,
  IdCard,
  Scale,
  Calculator,
  CalendarDays,
  Stethoscope,
  Boxes,
  BusFront,
  ArrowRight,
} from "lucide-react";

const categories = [
  { title: "Software Engineering", jobs: "3 open positions", icon: Code2 },
  { title: "Marketing & Communication", jobs: "2 open positions", icon: Megaphone },
  { title: "Business Development", jobs: "1 open positions", icon: PieChart },
  { title: "Customer Service", jobs: "1 open positions", icon: MessageCircleMore },
  { title: "Finance", jobs: "1 open positions", icon: TrendingUp },
  { title: "Human Resources", jobs: "1 open positions", icon: IdCard },
  { title: "Legal", jobs: "0 open positions", icon: Scale },
  { title: "Accounting", jobs: "0 open positions", icon: Calculator },
  { title: "Project Management", jobs: "0 open positions", icon: CalendarDays },
  { title: "Healthcare", jobs: "0 open positions", icon: Stethoscope },
  { title: "Construction", jobs: "0 open positions", icon: Boxes },
  { title: "Transportation", jobs: "0 open positions", icon: BusFront },
];

export default function CategoriesSection() {
  return (
    <section className="w-full bg-[#f4f4f4] py-16">
      <div className="mx-auto max-w-[1200px] px-4">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((cat, i) => {
            const Icon = cat.icon;

            return (
              <div
                key={i}
                className="group cursor-pointer rounded-lg bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 flex justify-center">
                  <Icon
                    className="h-8 w-8 text-orange-500 transition duration-300 group-hover:scale-110"
                  />
                </div>

                <h3 className="mb-1 text-[15px] font-semibold text-gray-800">
                  {cat.title}
                </h3>

                <p className="text-sm text-gray-500">
                  {cat.jobs}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <button className="flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
            All Categories
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}