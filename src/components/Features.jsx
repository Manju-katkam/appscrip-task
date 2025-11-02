const Features = () => {
  const features = [
    {
      icon: '🚀',
      title: 'Lightning Fast',
      description: 'Experience blazing fast performance with our optimized infrastructure and cutting-edge technology.',
    },
    {
      icon: '🎨',
      title: 'Beautiful Design',
      description: 'Stunning UI/UX designs that captivate users and enhance their experience with your product.',
    },
    {
      icon: '🔒',
      title: 'Secure & Safe',
      description: 'Enterprise-grade security with end-to-end encryption to keep your data safe and protected.',
    },
    {
      icon: '📱',
      title: 'Fully Responsive',
      description: 'Perfectly optimized for all devices - desktop, tablet, and mobile for seamless experience.',
    },
    {
      icon: '⚡',
      title: 'Easy Integration',
      description: 'Seamlessly integrate with your existing tools and workflows with our powerful API.',
    },
    {
      icon: '🌟',
      title: '24/7 Support',
      description: 'Round-the-clock customer support to help you whenever you need assistance or guidance.',
    },
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Powerful Features for
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Modern Businesses
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to build, launch, and scale your product successfully.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-8 rounded-2xl border border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all group bg-white"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features

