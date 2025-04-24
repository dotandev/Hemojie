import { Container } from '@/components/Container';
import { FadeIn } from '../uis/FadeIn';
import Image from 'next/image';

export const HomeHero = () => {
    return (
        <div className="hero-container">
            <Container className="mt-24 sm:mt-32 md:mt-56">
                <FadeIn className="max-w-3xl">
                </FadeIn>
            </Container>
        </div>
    );
};
