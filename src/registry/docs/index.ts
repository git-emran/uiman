import { formDocs } from "./form-docs"
import { dataDisplayDocs } from "./data-display-docs"
import { overlayDocs } from "./overlay-docs"
import { layoutNavDocs } from "./layout-nav-docs"
import type { ComponentDoc } from "./types"

export const componentDocs: Record<string, ComponentDoc> = {
  ...formDocs,
  ...dataDisplayDocs,
  ...overlayDocs,
  ...layoutNavDocs,
}

export function getComponentDoc(name: string): ComponentDoc | undefined {
  return componentDocs[name.toLowerCase()]
}

export type { ComponentDoc, ComponentExampleItem, ApiComponentDoc, ApiProp } from "./types"
