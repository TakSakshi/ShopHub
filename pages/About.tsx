const About = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">About ShopHub</h1>

        <div className="prose prose-lg max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-bold mb-4">Who We Are</h2>
            <p className="text-muted-foreground leading-relaxed">
              ShopHub is your premier destination for quality products at unbeatable prices. Founded with a passion for excellence and customer satisfaction, we've grown to become a trusted name in online shopping.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              We believe shopping should be easy, enjoyable, and accessible to everyone. Our mission is to provide a seamless e-commerce experience with a wide variety of products, competitive prices, and exceptional customer service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Why Choose Us?</h2>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span><strong>Wide Selection:</strong> Browse thousands of products across multiple categories</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span><strong>Quality Assured:</strong> We partner with trusted brands and suppliers</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span><strong>Fast Shipping:</strong> Quick and reliable delivery to your doorstep</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span><strong>Secure Payments:</strong> Your transactions are safe with us</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary font-bold">✓</span>
                <span><strong>24/7 Support:</strong> Our team is always here to help</span>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Our Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-muted/50 rounded-lg p-6">
                <h3 className="font-semibold mb-2">Customer First</h3>
                <p className="text-sm text-muted-foreground">
                  Your satisfaction is our top priority. We go above and beyond to ensure you have the best shopping experience.
                </p>
              </div>
              <div className="bg-muted/50 rounded-lg p-6">
                <h3 className="font-semibold mb-2">Innovation</h3>
                <p className="text-sm text-muted-foreground">
                  We constantly improve our platform with the latest technology to serve you better.
                </p>
              </div>
              <div className="bg-muted/50 rounded-lg p-6">
                <h3 className="font-semibold mb-2">Trust</h3>
                <p className="text-sm text-muted-foreground">
                  We build lasting relationships through transparency and reliability.
                </p>
              </div>
              <div className="bg-muted/50 rounded-lg p-6">
                <h3 className="font-semibold mb-2">Sustainability</h3>
                <p className="text-sm text-muted-foreground">
                  We're committed to eco-friendly practices and responsible business.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default About;
