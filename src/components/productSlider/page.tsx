'use client'
import React from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '../ui/carousel'
import Image from 'next/image'
import Autoplay from 'embla-carousel-autoplay'

export default function ProductSlider({ images, altContent }: { images: string[], altContent: string }) {
    return (
        <div className="relative">
            <Carousel opts={{
                align: "center",
                loop: true,
            }} plugins={[
                Autoplay({
                    delay: 3000,
                }),
            ]} className="w-full">
                <CarouselContent>
                    {images.map((img, index) => (
                        <CarouselItem key={index}>
                            <div className="relative aspect-square w-full max-w-md mx-auto">
                                <Image
                                    src={img}
                                    alt={altContent}
                                    fill
                                    className="object-cover rounded-lg shadow-md"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    priority={index === 0}
                                />
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
            </Carousel>
        </div>
    )
}
