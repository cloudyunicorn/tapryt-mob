import { useRouter, type RelativePathString } from 'expo-router';
import { useEffect } from 'react';
import { Dimensions, ScrollView, Text, View } from 'react-native';
import { Button, Card } from 'react-native-paper';
import { AuthButton } from '../../components/auth-button';
import { useAuth } from '../../lib/AuthContext';

const { width } = Dimensions.get('window');

export default function Home() {
  const router = useRouter();
  const { session } = useAuth();

  useEffect(() => {
    if (session) {
      router.replace('/dashboard' as RelativePathString);
    }
  }, [session]);

  const features = [
    {
      icon: '📱',
      title: 'Smart QR Codes',
      description: 'Generate dynamic QR codes that instantly share your contact information with a simple scan.',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '🎨',
      title: 'Custom Designs',
      description: 'Choose from hundreds of professional templates or create your own unique digital card design.',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: '📊',
      title: 'Analytics & Insights',
      description: 'Track who viewed your card, when they contacted you, and measure your networking success.',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: '🔗',
      title: 'Instant Sharing',
      description: 'Share your digital card via text, email, social media, or NFC with just one tap.',
      gradient: 'from-orange-500 to-yellow-500'
    },
    {
      icon: '☁️',
      title: 'Real-time Updates',
      description: 'Update your information once and everyone who has your card gets the latest details instantly.',
      gradient: 'from-red-500 to-pink-500'
    },
    {
      icon: '👥',
      title: 'Contact Management',
      description: 'Organize and manage all your business contacts in one place with smart categorization.',
      gradient: 'from-purple-500 to-blue-500'
    }
  ];

  const testimonials = [
    {
      name: 'Alex Thompson',
      role: 'Sales Director at InnovateX',
      content: 'TapRyt has transformed my networking game. I\'ve doubled my meaningful connections since switching to digital cards.',
      avatar: 'AT',
      rating: 5
    },
    {
      name: 'Maria Santos',
      role: 'Entrepreneur & Consultant',
      content: 'Never running out of business cards again! The real-time updates are a lifesaver when I change my contact info.',
      avatar: 'MS',
      rating: 5
    },
    {
      name: 'David Kim',
      role: 'Marketing Manager',
      content: 'The custom designs and QR codes make such a great first impression. I love seeing the analytics.',
      avatar: 'DK',
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      name: 'Personal',
      price: '$9',
      description: 'Perfect for professionals and entrepreneurs',
      features: [
        '1 digital business card',
        'Basic templates',
        'QR code generation',
        'Basic analytics',
        'Social media links'
      ],
      popular: false
    },
    {
      name: 'Professional',
      price: '$19',
      description: 'Ideal for active networkers and sales teams',
      features: [
        '5 digital business cards',
        'Premium templates',
        'Custom branding',
        'Advanced analytics',
        'Contact management',
        'NFC support',
        'Lead capture forms'
      ],
      popular: true
    },
    {
      name: 'Business',
      price: '$49',
      description: 'For teams and growing organizations',
      features: [
        'Unlimited digital cards',
        'Team management',
        'Custom domains',
        'API integrations',
        'CRM sync',
        'Advanced reporting',
        'Priority support'
      ],
      popular: false
    }
  ];

  if (session) return null;

  return (
    <ScrollView className="flex-1 bg-slate-50">
      {/* Hero Section */}
      <View className="px-4 sm:px-6 py-8 sm:py-12 bg-gradient-to-br from-slate-50 to-white">
        <View className="items-center">
          <View className="flex-row items-center gap-2 p-6 sm:p-8">
          <View className="w-8 h-8 bg-blue-500 rounded-lg items-center justify-center">
            <Text className="text-white font-bold text-sm">TR</Text>
          </View>
          <Text className="text-2xl sm:text-4xl font-bold text-blue-600">TapRyt</Text>
        </View>
          <View className="flex-row items-center gap-2 px-3 sm:px-4 py-2 bg-green-50 border border-green-200 rounded-full mb-4 sm:mb-6">
            <Text className="text-green-700 text-xs sm:text-sm font-medium">🌱 100% Eco-Friendly Networking</Text>
          </View>

          <Text className="text-2xl sm:text-4xl font-extrabold text-center mb-4 text-slate-900">
            Your{'\n'}
            <Text className="text-blue-600">Digital Business Card</Text>{'\n'}
            Revolution
          </Text>

          <Text className="text-base sm:text-lg text-slate-600 mb-6 sm:mb-8 text-center px-4 leading-relaxed">
            Create stunning digital visiting cards that make lasting impressions. Share instantly, track engagement, and never run out of cards again.
          </Text>

          <View className="flex-col sm:flex-row gap-3 mb-6 sm:mb-8">
            <AuthButton />
            <Button mode="outlined" className="border-blue-500">
              View Demo Card
            </Button>
          </View>

          <View className="flex-row flex-wrap justify-center gap-4 text-xs sm:text-sm text-slate-500">
            <View className="flex-row items-center gap-1">
              <Text className="text-green-500">✓</Text>
              <Text className="text-slate-600">Free card forever</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <Text className="text-green-500">✓</Text>
              <Text className="text-slate-600">No setup fees</Text>
            </View>
            <View className="flex-row items-center gap-1">
              <Text className="text-green-500">✓</Text>
              <Text className="text-slate-600">Works on all devices</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Stats Section */}
      <View className="bg-white py-8 sm:py-12">
        <View className="px-4 sm:px-6">
          <View className="flex-row flex-wrap justify-around gap-4 sm:gap-6">
            <View className="items-center">
              <Text className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1">50K+</Text>
              <Text className="text-slate-600 text-center text-sm sm:text-base">Digital Cards{'\n'}Created</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl sm:text-3xl font-bold text-purple-600 mb-1">2M+</Text>
              <Text className="text-slate-600 text-center text-sm sm:text-base">Contacts{'\n'}Shared</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl sm:text-3xl font-bold text-green-600 mb-1">10K</Text>
              <Text className="text-slate-600 text-center text-sm sm:text-base">Trees{'\n'}Saved</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl sm:text-3xl font-bold text-orange-600 mb-1">95%</Text>
              <Text className="text-slate-600 text-center text-sm sm:text-base">Customer{'\n'}Satisfaction</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Features Section */}
      <View className="py-8 sm:py-12 px-4 sm:px-6">
        <View className="mb-8 sm:mb-12">
          <Text className="text-2xl sm:text-3xl font-bold text-center mb-4 text-slate-900">
            Everything You Need for{'\n'}
            <Text className="text-blue-600">Smart Networking</Text>
          </Text>
          <Text className="text-base sm:text-lg text-slate-600 text-center px-4">
            Powerful features that make networking effortless, trackable, and environmentally friendly.
          </Text>
        </View>

        <View className="gap-4">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white border border-slate-200 rounded-2xl" mode="elevated">
              <Card.Content className="p-4 sm:p-6">
                <View className="flex-row items-start gap-4">
                  <View className="w-12 h-12 bg-blue-100 rounded-xl items-center justify-center">
                    <Text className="text-2xl">{feature.icon}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="text-base sm:text-lg font-semibold mb-2 text-slate-900">
                      {feature.title}
                    </Text>
                    <Text className="text-slate-600 leading-relaxed text-sm sm:text-base">
                      {feature.description}
                    </Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>
      </View>

      {/* How It Works Section */}
      <View className="bg-white py-8 sm:py-12 px-4 sm:px-6">
        <View className="mb-8 sm:mb-12">
          <Text className="text-2xl sm:text-3xl font-bold text-center mb-4 text-slate-900">
            Get Started in{'\n'}
            <Text className="text-blue-600">3 Simple Steps</Text>
          </Text>
        </View>

        <View className="gap-6 sm:gap-8">
          <View className="items-center">
            <View className="w-16 h-16 bg-blue-500 rounded-full items-center justify-center mb-4">
              <Text className="text-white text-2xl font-bold">1</Text>
            </View>
            <Text className="text-base sm:text-lg font-semibold mb-2">Create Your Card</Text>
            <Text className="text-slate-600 text-center px-4 text-sm sm:text-base">
              Choose a template and add your contact information, social links, and professional details in minutes.
            </Text>
          </View>

          <View className="items-center">
            <View className="w-16 h-16 bg-purple-500 rounded-full items-center justify-center mb-4">
              <Text className="text-white text-2xl font-bold">2</Text>
            </View>
            <Text className="text-base sm:text-lg font-semibold mb-2">Share Instantly</Text>
            <Text className="text-slate-600 text-center px-4 text-sm sm:text-base">
              Share your card via QR code, NFC, link, or directly through messaging apps and social media.
            </Text>
          </View>

          <View className="items-center">
            <View className="w-16 h-16 bg-green-500 rounded-full items-center justify-center mb-4">
              <Text className="text-white text-2xl font-bold">3</Text>
            </View>
            <Text className="text-base sm:text-lg font-semibold mb-2">Track & Connect</Text>
            <Text className="text-slate-600 text-center px-4 text-sm sm:text-base">
              Monitor card views, manage new contacts, and build meaningful professional relationships.
            </Text>
          </View>
        </View>
      </View>

      {/* Testimonials Section */}
      <View className="py-8 sm:py-12 px-4 sm:px-6">
        <View className="mb-8 sm:mb-12">
          <Text className="text-2xl sm:text-3xl font-bold text-center mb-4 text-slate-900">
            Trusted by{'\n'}
            <Text className="text-blue-600">Professionals Worldwide</Text>
          </Text>
          <Text className="text-base sm:text-lg text-slate-600 text-center px-4">
            Join thousands of professionals who&apos;ve upgraded their networking game.
          </Text>
        </View>

        <View className="gap-4">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-slate-50 border border-slate-200 rounded-2xl" mode="elevated">
              <Card.Content className="p-4 sm:p-6">
                <View className="flex-row gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Text key={i} className="text-yellow-400 text-base sm:text-lg">★</Text>
                  ))}
                </View>
                <Text className="text-slate-700 mb-4 leading-relaxed text-sm sm:text-base">
                  &quot;{testimonial.content}&quot;
                </Text>
                <View className="flex-row items-center gap-3">
                  <View className="w-12 h-12 bg-blue-500 rounded-full items-center justify-center">
                    <Text className="text-white font-semibold">{testimonial.avatar}</Text>
                  </View>
                  <View>
                    <Text className="font-semibold text-slate-900 text-sm sm:text-base">{testimonial.name}</Text>
                    <Text className="text-xs sm:text-sm text-slate-500">{testimonial.role}</Text>
                  </View>
                </View>
              </Card.Content>
            </Card>
          ))}
        </View>
      </View>

      {/* Pricing Section */}
      <View className="bg-white py-8 sm:py-12 px-4 sm:px-6">
        <View className="mb-8 sm:mb-12">
          <Text className="text-2xl sm:text-3xl font-bold text-center mb-4 text-slate-900">
            Choose Your{'\n'}
            <Text className="text-blue-600">Perfect Plan</Text>
          </Text>
          <Text className="text-base sm:text-lg text-slate-600 text-center px-4">
            Start free and upgrade as you grow. All plans include our core features.
          </Text>
        </View>

        <View className="gap-4 sm:gap-6">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`rounded-2xl border-2 ${
                plan.popular
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-slate-200 bg-white'
              }`}
              mode="elevated"
            >
              <Card.Content className="p-4 sm:p-6">
                {plan.popular && (
                  <View className="bg-blue-500 px-3 sm:px-4 py-2 rounded-full mb-4 self-center">
                    <Text className="text-white text-xs sm:text-sm font-semibold">Most Popular</Text>
                  </View>
                )}

                <View className="items-center mb-4 sm:mb-6">
                  <Text className="text-xl sm:text-2xl font-bold mb-2">{plan.name}</Text>
                  <View className="flex-row items-baseline">
                    <Text className="text-3xl sm:text-4xl font-extrabold">{plan.price}</Text>
                    <Text className="text-base sm:text-lg text-slate-500">/month</Text>
                  </View>
                  <Text className="text-slate-600 text-center mt-2 text-sm sm:text-base">{plan.description}</Text>
                </View>

                <View className="gap-2 sm:gap-3 mb-4 sm:mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <View key={featureIndex} className="flex-row items-center gap-3">
                      <Text className="text-green-500">✓</Text>
                      <Text className="text-slate-700 flex-1 text-sm sm:text-base">{feature}</Text>
                    </View>
                  ))}
                </View>

                <Button
                  mode={plan.popular ? "contained" : "outlined"}
                  buttonColor={plan.popular ? "#3b82f6" : undefined}
                  className={plan.popular ? "" : "border-blue-500"}
                >
                  Get Started
                </Button>
              </Card.Content>
            </Card>
          ))}
        </View>
      </View>

      {/* CTA Section */}
      <View className="py-8 sm:py-12 px-4 sm:px-6 items-center">
        <Text className="text-2xl sm:text-3xl font-bold text-center mb-4 text-slate-900">
          Ready to Transform Your{'\n'}
          <Text className="text-blue-600">Networking Game?</Text>
        </Text>
        <Text className="text-base sm:text-lg text-slate-600 mb-6 sm:mb-8 text-center px-4 leading-relaxed">
          Join thousands of professionals who&apos;ve already made the switch to smart, sustainable networking.
        </Text>
        <View className="flex-col sm:flex-row gap-3">
          <AuthButton />
          <Button mode="outlined" className="border-blue-500">
            Schedule Demo
          </Button>
        </View>
      </View>

      {/* Footer */}
      <View className="border-t border-slate-200 py-6 sm:py-8 px-4 sm:px-6">
        <View className="items-center mb-4 sm:mb-6">
          <View className="flex-row items-center gap-2 mb-4">
            <View className="w-8 h-8 bg-blue-500 rounded-lg items-center justify-center">
              <Text className="text-white font-bold text-sm">TR</Text>
            </View>
            <Text className="text-lg sm:text-xl font-bold text-blue-600">TapRyt</Text>
          </View>
          <Text className="text-slate-600 text-center text-sm sm:text-base">
            The future of professional networking is here.
          </Text>
        </View>

        <View className="items-center">
          <Text className="text-xs sm:text-sm text-slate-500 text-center">
            © {new Date().getFullYear()} TapRyt — Built with Supabase & React Native
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
