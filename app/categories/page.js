// /categories: every category from /admin → Home page → Categories, as cards. Each opens /categories/[slug].
import SplitTitle from '@/components/SplitTitle';
import CategoryCard from '@/components/CategoryCard';
import { Star } from '@/components/Icons';
import { getHomeContent } from '@/lib/home-data';
import { categoriesWithSlugs } from '@/lib/home-content';

export const revalidate = 60; // admin saves show up right away (revalidated), otherwise within a minute

export async function generateMetadata() {
  const { categories: c } = await getHomeContent();
  const title = (c.pageTitle || 'All categories').replace(/\*/g, '');
  return { title: { absolute: `${title} · dotwrap` }, description: c.pageIntro || c.intro, alternates: { canonical: '/categories' } };
}

export default async function CategoriesPage() {
  const { categories: c } = await getHomeContent();
  const items = categoriesWithSlugs(c.items);

  return (
    <>
      <section className="bhero">
        <div className="wrap">
          <div className="head" data-reveal>
            <p className="head__k">
              <span className="head__n">01</span> {c.pageKicker || c.kicker}
            </p>
            <h1 className="head__t">
              <SplitTitle text={c.pageTitle || 'All categories'} />
              <Star />
            </h1>
            <div className="head__side">
              <p className="bhero__lead">{c.pageIntro || c.intro}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="blist" aria-label="Categories">
        <div className="wrap">
          {items.length === 0 ? (
            <p className="blist__empty">No categories yet.</p>
          ) : (
            <ul className="ccats">
              {items.map((it, i) => (
                <CategoryCard key={it.slug} it={it} i={i} />
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
