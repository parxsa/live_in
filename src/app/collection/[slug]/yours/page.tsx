import { View } from "./View";

export default async function Page({ params }: PageProps<"/collection/[slug]/yours">) {
  return <View slug={(await params).slug} />;
}
