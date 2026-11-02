import Paw from "./Paw";

export default function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <Paw />
      {children}
    </span>
  );
}
