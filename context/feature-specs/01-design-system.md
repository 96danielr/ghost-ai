read ´AGENTS.md´ before starting 

we´re adding the design system and UI primitive components

Install and configure ´shadcn/ui´

add these shadcn components:

-Button
-Card
-Dialog
-Input
-Tabs
-Textarea
-ScrollArea

dont modify the generated ´components/ui/*´ fils after installation

also install ´lucid-react´

create ´lib/utils.js´ with a reusable ´cn()´ helper for merging tailwind classes 

ensure all the components mach the existing dark theme in ´globals.css´

### check when is done
-All components import without errors 
-´cn()´ works properly
-no default light styling appears
