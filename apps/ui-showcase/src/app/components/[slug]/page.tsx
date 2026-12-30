import { notFound } from 'next/navigation';
import DocsLayout from '@/components/organisms/DocsLayout';
import ComponentPlayground from '@/components/organisms/ComponentPlayground';
import { COMPONENT_REGISTRY } from '@/lib/registry';

export function generateStaticParams() {
  return COMPONENT_REGISTRY.map((comp) => ({ slug: comp.slug }));
}

export default function ComponentDocPage({
  params,
}: {
  params: { slug: string };
}) {
  const spec = COMPONENT_REGISTRY.find((c) => c.slug === params.slug);
  if (!spec) notFound();

  return (
    <DocsLayout activeSlug={spec.slug}>
      <ComponentPlayground spec={spec} />
    </DocsLayout>
  );
}
