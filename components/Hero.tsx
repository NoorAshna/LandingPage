'use client';

import { useEffect, useState, useRef } from 'react';
import { Stage, Layer, Group, Text, Rect, Circle, Image as KonvaImage } from 'react-konva';
import useImage from 'use-image';

const IllustrationImage = ({ isMobile }: { isMobile: boolean }) => {
    const [image] = useImage('/illustration.svg');
    if (isMobile) return null;

    return (
        <KonvaImage
            image={image}
            x={480}
            y={-20}
            width={300}
            height={300}
        />
    );
};

const Hero = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [containerWidth, setContainerWidth] = useState(1200);
    const [isMobile, setIsMobile] = useState(false);

    // Design constants
    const DESIGN_WIDTH = 1200;
    const DESIGN_HEIGHT = 600;
    const CARD_DESIGN_WIDTH = 900;

    // Scale based on container width
    const scale = containerWidth / DESIGN_WIDTH;
    const stageHeight = DESIGN_HEIGHT * scale;

    const groupX = 200 * scale;
    const groupY = 100 * scale;

    // ResizeObserver to track container width responsively
    useEffect(() => {
        if (!containerRef.current) return;

        const observer = new ResizeObserver((entries) => {
            const width = entries[0].contentRect.width;
            setContainerWidth(width);
            setIsMobile(width < 768);
        });

        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="bg-neutral-silver py-10" id="home">
            <div
                ref={containerRef}
                className="w-full max-w-[1200px] mx-auto relative"
                style={{ height: stageHeight }}
            >
                <Stage
                    width={containerWidth}
                    height={stageHeight}
                    style={{ cursor: 'grab', width: '100%', height: '100%' }}
                >
                    <Layer>
                        {/* DRAGGABLE HERO CONTENT */}
                        <Group
                            draggable
                            x={groupX}
                            y={groupY}
                            scaleX={scale}
                            scaleY={scale}
                            onDragStart={(e) => {
                                const container = e.target.getStage()?.container();
                                if (container) container.style.cursor = 'grabbing';
                            }}
                            onDragEnd={(e) => {
                                const container = e.target.getStage()?.container();
                                if (container) container.style.cursor = 'grab';
                            }}
                        >
                            <Rect
                                x={-50}
                                y={-50}
                                width={CARD_DESIGN_WIDTH}
                                height={400}
                                fill="#F5F7FA"
                                cornerRadius={20}
                                shadowColor="black"
                                shadowBlur={10}
                                shadowOpacity={0.1}
                                shadowOffsetY={4}
                            />

                            <Text
                                x={0}
                                y={0}
                                text="Lessons and insights"
                                fontSize={48}
                                fontFamily="Inter, sans-serif"
                                fontStyle="bold"
                                fill="#4D4D4D"
                                width={CARD_DESIGN_WIDTH - 100}
                            />

                            <Text
                                x={0}
                                y={60}
                                text="from 8 years"
                                fontSize={48}
                                fontFamily="Inter, sans-serif"
                                fontStyle="bold"
                                fill="#4CAF4F"
                                width={CARD_DESIGN_WIDTH - 100}
                            />

                            <Text
                                x={0}
                                y={140}
                                text="Where to grow your business as a photographer:"
                                fontSize={16}
                                fontFamily="Inter, sans-serif"
                                fill="#717171"
                                width={500}
                            />
                            <Text
                                x={0}
                                y={165}
                                text="site or social media?"
                                fontSize={16}
                                fontFamily="Inter, sans-serif"
                                fill="#717171"
                                width={500}
                            />

                            {/* BUTTON */}
                            <Group>
                                <Rect
                                    x={0}
                                    y={220}
                                    width={150}
                                    height={50}
                                    fill="#4CAF4F"
                                    cornerRadius={8}
                                    shadowColor="black"
                                    shadowBlur={8}
                                    shadowOpacity={0.2}
                                    shadowOffsetY={2}
                                />
                                <Text
                                    x={35}
                                    y={235}
                                    text="Register"
                                    fontSize={18}
                                    fontFamily="Inter, sans-serif"
                                    fontStyle="600"
                                    fill="white"
                                />
                            </Group>

                            {/* Illustration (hidden on mobile) */}
                            <IllustrationImage isMobile={isMobile} />
                        </Group>

                        {/* DOTS */}
                        <Group
                            x={containerWidth / 2 - 30}
                            y={stageHeight - 40}
                        >
                            <Circle radius={6} fill="#4CAF4F" />
                            <Circle x={25} radius={6} fill="#4CAF4F" opacity={0.3} />
                            <Circle x={50} radius={6} fill="#4CAF4F" opacity={0.3} />
                        </Group>
                    </Layer>
                </Stage>
            </div>
        </section>
    );
};

export default Hero;
