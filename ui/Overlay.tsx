import clsx from "clsx";

interface IOverlayProps {
  show: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
}
export default function Overlay({ children, show, onClick }: IOverlayProps) {
  if (!show) return null;
  return (
    <div
      className={clsx("fixed inset-0 z-40 bg-background/60 transition-opacity", {
        "-z-1! opacity-0": !show,
      })}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
