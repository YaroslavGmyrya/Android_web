import { AndroidData } from "../types/AndroidData";

export default function Info({ android_info }: { android_info?: AndroidData }) {
  return (
    <div className="w-[220px] h-[600px] absolute top-18 right-0 p-2 z-[9999] overflow-y-auto overflow-hidden">
      {android_info &&
        Object.entries(android_info).map(([key, value]) => (
          <div key={key} className="flex justify-between text-[#4B5563]">
            <span >{key}:</span>
            <span>{value}</span>
          </div>
        ))}
    </div>
  );
}