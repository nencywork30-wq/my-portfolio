import { Text } from "@/components/ui/text";

interface ActionLabelProps {
  children: string;
}

export function ActionLabel({ children }: ActionLabelProps) {
  return (
    <Text className="inline-grid min-w-0 overflow-hidden leading-[1.35]">
      <Text className="col-start-1 row-start-1 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover/control:-translate-y-full motion-safe:group-focus-visible/control:-translate-y-full">
        {children}
      </Text>
      <Text aria-hidden="true" className="col-start-1 row-start-1 translate-y-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover/control:translate-y-0 motion-safe:group-focus-visible/control:translate-y-0">
        {children}
      </Text>
    </Text>
  );
}
