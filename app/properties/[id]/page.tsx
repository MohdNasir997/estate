import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPropertyById } from '@/src/data/properties';
import { getAgentById } from '@/src/data/agents';
import { Navbar } from '@/src/components/estate/layout/Navbar';
import { Footer } from '@/src/components/estate/layout/Footer';
import { MobileNav } from '@/src/components/estate/layout/MobileNav';
import { PropertyHero } from '@/src/components/estate/properties/PropertyHero';
import { PropertyGallery } from '@/src/components/estate/properties/PropertyGallery';
import { PropertyDetails } from '@/src/components/estate/properties/PropertyDetails';
import { PropertyDescription } from '@/src/components/estate/properties/PropertyDescription';
import { PropertyAmenities } from '@/src/components/estate/properties/PropertyAmenities';
import { PropertyLocation } from '@/src/components/estate/properties/PropertyLocation';
import { PropertyAgent } from '@/src/components/estate/properties/PropertyAgent';
import { PropertyContact } from '@/src/components/estate/properties/PropertyContact';

interface PropertyPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: PropertyPageProps): Promise<Metadata> {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) {
    return {
      title: 'Property Not Found',
    };
  }

  return {
    title: `${property.name} - Vistahaven`,
    description: property.description?.substring(0, 160) || `View ${property.name} located in ${property.location}.`,
  };
}

export default async function PropertyDetailPage({ params }: PropertyPageProps) {
  const { id } = await params;
  const property = getPropertyById(id);

  if (!property) {
    notFound();
  }

  const agent = property.agentId ? getAgentById(property.agentId) : null;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <div className="container mx-auto px-4 py-8">
          {/* Property Hero */}
          <div className="mb-8">
            <PropertyHero property={property} />
          </div>

          {/* Property Gallery */}
          <div className="mb-8">
            <PropertyGallery
              images={property.gallery || [property.image]}
              mainImage={property.image}
            />
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Property Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* Property Details */}
              <PropertyDetails property={property} />

              {/* Property Description */}
              {property.description && (
                <PropertyDescription description={property.description} />
              )}

              {/* Property Amenities */}
              {property.amenities && property.amenities.length > 0 && (
                <PropertyAmenities amenities={property.amenities} />
              )}

              {/* Property Location */}
              {property.address && property.city && property.state && property.zipCode && (
                <PropertyLocation
                  address={property.address}
                  city={property.city}
                  state={property.state}
                  zipCode={property.zipCode}
                />
              )}
            </div>

            {/* Right Column - Agent & Contact */}
            <div className="space-y-8">
              {/* Property Agent */}
              {agent && <PropertyAgent agent={agent} />}

              {/* Contact Form */}
              <PropertyContact
                propertyId={property.id}
                propertyName={property.name}
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <MobileNav />
    </>
  );
}
