import { StructureBuilder } from "sanity/structure";

export const structure = (S: StructureBuilder) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Hero Section")
        .child(S.document().schemaType("heroSection").documentId("heroSection")),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => item.getId() !== "heroSection"
      ),
    ]);