import {
  Package,
  MessageSquare,
  ShoppingBag,
  Headset,
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    [Package, "Product variety"],
    [ShoppingBag, "Bulk enquiries"],
    [MessageSquare, "Direct quotations"],
    [Headset, "Customer assistance"],
  ];

  return (
    <div className="container highlights">
      {features.map(([Icon, label]) => (
        <div key={label}>
          <Icon size={23} />
          {label}
        </div>
      ))}
    </div>
  );
}