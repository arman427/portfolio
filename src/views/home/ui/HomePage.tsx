import { About } from "@/widgets/about";
import { Contact } from "@/widgets/contact";
import { Hero } from "@/widgets/hero";
import { Services } from "@/widgets/services";
import { Stack } from "@/widgets/stack";
import { Work } from "@/widgets/work";
import { PageReady } from "@/shared/lib/page-ready";

export function HomePage() {
    return (
        <>
            <Hero />
            <About />
            <Work />
            <Services />
            <Stack />
            <Contact />
            <PageReady />
        </>
    );
}
