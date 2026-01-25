import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

const AccordionItem = ({ title, content }: { title: string; content: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-4 text-left font-bold text-gray-800"
      >
        {title}
        {isOpen ? <ChevronUp size={20} className="text-green-500" /> : <ChevronDown size={20} className="text-green-500" />}
      </button>
      {isOpen && <div className="pb-4 text-gray-500 text-sm leading-relaxed">{content}</div>}
    </div>
  );
};

export default AccordionItem;
