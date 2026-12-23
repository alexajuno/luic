import { type AnchorHTMLAttributes, type ComponentType, createContext, type Ref, useContext } from "react";

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; ref?: Ref<HTMLAnchorElement> };

export const LinkAs = createContext<ComponentType<LinkProps> | "a">("a");

export function Link(props: LinkProps) {
  const As = useContext(LinkAs);
  return <As {...props} />;
}
