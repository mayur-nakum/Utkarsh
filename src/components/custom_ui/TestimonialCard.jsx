import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function TestimonialCard({ testimonial }) {
    return (
        <Card className="p-5 gap-3">
            <div className="flex items-center gap-2">
                <img className="size-16 rounded-full object-cover" src={testimonial.image} alt={testimonial.name} />
                <CardHeader className="flex-1 p-0 gap-0">
                    <CardTitle>{testimonial.name}</CardTitle>
                    <CardDescription>{testimonial.role}</CardDescription>
                </CardHeader>
            </div>
            <p>"{testimonial.feedback}"</p>
        </Card>
    )
}
