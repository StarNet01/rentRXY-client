import HttpClient from "../httpClient/HttpClient";

// تعریف تایپ‌های مورد نیاز
export interface CarFilterParams {
  pickUpDate?: string;
  dropOffDate?: string;
  pickUpTime?: string;
  dropOffTime?: string;
  location?: string;
  vehicleType?: string;
  color?: string;
  passengers?: number;
  transmission?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

export interface Car {
  id: number;
  name: string;
  brand: string;
  model: string;
  year: number;
  color: string;
  transmission: string;
  fuelType: string;
  seats: number;
  pricePerDay: number;
  location: string;
  images: string[];
  available: boolean;
  rating: number;
  vehicleType: string;
  description: string;
}

export interface CarsResponse {
  data: Car[];
  total: number;
  page: number;
  limit: number;
}

class CarsService {
  private httpClient: HttpClient;

  constructor() {
    this.httpClient = HttpClient.getInstance();
  }

  // دریافت همه خودروها با فیلترهای مختلف
  async getCars(filters: CarFilterParams = {}): Promise<CarsResponse> {
    try {
      // تبدیل فیلترها به پارامترهای URL
      const queryParams = new URLSearchParams();

      // اضافه کردن پارامترها به URL اگر وجود داشته باشند
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
          queryParams.append(key, value.toString());
        }
      });

      const queryString = queryParams.toString();
      const endpoint = `cars${queryString ? `?${queryString}` : ""}`;

      const response = await this.httpClient.get<CarsResponse>(endpoint);
      return response.data;
    } catch (error) {
      console.error("Error fetching cars:", error);
      // در حالت خطا یک پاسخ خالی برگردان
      return {
        data: [],
        total: 0,
        page: 1,
        limit: 10,
      };
    }
  }

  // دریافت اطلاعات یک خودرو با ID
  async getCarById(id: number): Promise<Car | null> {
    try {
      const response = await this.httpClient.get<Car>(`cars/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching car with ID ${id}:`, error);
      return null;
    }
  }

  // برای استفاده موقت و تست، داده‌های فیکی برمی‌گرداند تا زمانی که API واقعی آماده شود
  async getMockCars(filters: CarFilterParams = {}): Promise<CarsResponse> {
    // ایجاد داده‌های موقت برای تست
    const mockCars: Car[] = Array.from({ length: 20 }, (_, index) => ({
      id: index + 1,
      name: `Car ${index + 1}`,
      brand: ["BMW", "Mercedes", "Audi", "Toyota", "Honda"][
        Math.floor(Math.random() * 5)
      ],
      model: `Model ${String.fromCharCode(
        65 + Math.floor(Math.random() * 26)
      )}`,
      year: 2018 + Math.floor(Math.random() * 6),
      color: ["Black", "White", "Red", "Blue", "Silver"][
        Math.floor(Math.random() * 5)
      ],
      transmission: Math.random() > 0.5 ? "Automatic" : "Manual",
      fuelType: ["Gasoline", "Diesel", "Electric", "Hybrid"][
        Math.floor(Math.random() * 4)
      ],
      seats: 2 + Math.floor(Math.random() * 6),
      pricePerDay: 100 + Math.floor(Math.random() * 400),
      location: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman"][
        Math.floor(Math.random() * 4)
      ],
      images: ["/car/test32.jpg"],
      available: Math.random() > 0.2,
      rating: 3 + Math.random() * 2,
      vehicleType: ["SUV", "Sedan", "Coupe", "Luxury", "Sport"][
        Math.floor(Math.random() * 5)
      ],
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    }));

    // اعمال فیلترها روی داده‌های تست
    let filteredCars = [...mockCars];

    // فیلتر بر اساس نوع خودرو
    if (filters.vehicleType) {
      filteredCars = filteredCars.filter(
        (car) => car.vehicleType === filters.vehicleType
      );
    }

    // فیلتر بر اساس رنگ
    if (filters.color) {
      filteredCars = filteredCars.filter((car) => car.color === filters.color);
    }

    // فیلتر بر اساس تعداد سرنشین
    if (filters.passengers) {
      filteredCars = filteredCars.filter(
        (car) => car.seats >= Number(filters.passengers)
      );
    }

    // فیلتر بر اساس نوع گیربکس
    if (filters.transmission) {
      filteredCars = filteredCars.filter(
        (car) => car.transmission === filters.transmission
      );
    }

    // فیلتر بر اساس قیمت
    if (filters.minPrice) {
      filteredCars = filteredCars.filter(
        (car) => car.pricePerDay >= Number(filters.minPrice)
      );
    }

    if (filters.maxPrice) {
      filteredCars = filteredCars.filter(
        (car) => car.pricePerDay <= Number(filters.maxPrice)
      );
    }

    // فیلتر بر اساس موقعیت
    if (filters.location) {
      filteredCars = filteredCars.filter(
        (car) => car.location === filters.location
      );
    }

    // صفحه‌بندی
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedCars = filteredCars.slice(startIndex, endIndex);

    // شبیه‌سازی تأخیر در پاسخ API
    await new Promise((resolve) => setTimeout(resolve, 500));

    return {
      data: paginatedCars,
      total: filteredCars.length,
      page,
      limit,
    };
  }
}

// ایجاد یک نمونه از سرویس
const carsService = new CarsService();

export default carsService;
