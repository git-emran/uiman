import type * as React from "react"

export interface ComponentExampleItem {
  id: string
  title: string
  description?: string
  component: React.ComponentType
  code: string
}

export interface ApiProp {
  name: string
  type: string
  default?: string
  description: string
}

export interface ApiComponentDoc {
  name: string
  description: string
  extends?: string
  props?: ApiProp[]
  dataAttributes?: Array<{ name: string; description: string }>
}

export interface VariantOptionDoc {
  value: string
  description: string
}

export interface VariantGroupDoc {
  name: string
  component?: string
  default?: string
  description?: string
  options: VariantOptionDoc[]
  preview?: {
    component: React.ComponentType
    code: string
  }
}

export interface ComponentDoc {
  usage: {
    imports: string
    code: string
  }
  examples: ComponentExampleItem[]
  variants?: VariantGroupDoc[]
  api: ApiComponentDoc[]
  accessibility?: string[]
  notes?: string[]
}
