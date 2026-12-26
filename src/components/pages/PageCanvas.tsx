'use client';

import type { ComponentType, ReactNode } from 'react';
import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/navigation/Footer';
import { configFor } from '@/components/pages/page-configs';
import type { HomeLayoutData, PageId } from '@/lib/home-layout';

export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#030303] text-neutral-100 font-sans min-h-screen selection:bg-amber-400 selection:text-black relative w-full overflow-x-clip">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

/**
 * Renders a saved layout with the same block config as the admin editor. Not Puck's own <Render>:
 * the layouts are flat, and importing it would send the editor's code to every visitor.
 */
export function PageCanvas({ page, data }: { page: PageId; data: HomeLayoutData }) {
  const { components } = configFor(page);
  return (
    <PageFrame>
      {data.content.map(({ type, props }) => {
        const block = components[type];
        if (!block) return null;
        const Block = block.render as ComponentType<Record<string, unknown>>;
        return <Block key={props.id} {...block.defaultProps} {...props} />;
      })}
    </PageFrame>
  );
}
