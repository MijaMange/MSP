import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote } from 'lucide-react';
import type { Testimonial as TestimonialType } from '@/lib/db';

interface TestimonialProps {
  testimonial: TestimonialType;
}

export const Testimonial = ({ testimonial }: TestimonialProps) => {
  const initials = testimonial.author
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <Card className="h-full">
      <CardContent className="pt-6">
        <Quote className="mb-4 h-8 w-8 text-primary/30" />
        <p className="mb-6 text-lg italic text-foreground">"{testimonial.quote}"</p>
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={testimonial.avatar_url} alt={testimonial.author} />
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{testimonial.author}</p>
            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
