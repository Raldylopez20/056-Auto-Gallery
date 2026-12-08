export type VehicleType = 'SUV' | 'Sedán' | 'Pickup' | 'Hatchback'

export type BrandName =
  | 'Lexus'
  | 'BMW'
  | 'Mercedes-Benz'
  | 'Toyota'
  | 'Honda'
  | 'Mazda'
  | 'Hyundai'
  | 'Kia'

export interface Vehicle {
  id: string
  slug: string
  brand: BrandName
  model: string
  trim: string
  year: number
  price: number
  type: VehicleType
  featured?: boolean
  badge?: string
  image: string
  gallery: string[]
  description: string
  specs: {
    engine: string
    horsepower: string
    transmission: string
    transmissionShort: string
    drivetrain: string
    drivetrainShort: string
    fuel: string
    mileage: string
  }
  generalInfo: {
    exteriorColor: string
    interiorColor: string
    doors: number
    passengers: number
    vin: string
    origin: string
  }
  equipment: string[]
}
