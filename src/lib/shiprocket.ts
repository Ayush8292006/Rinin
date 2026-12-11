const SHIPROCKET_EMAIL = process.env.SHIPROCKET_EMAIL || "";
const SHIPROCKET_PASSWORD = process.env.SHIPROCKET_PASSWORD || "";
const PICKUP_PINCODE = process.env.SHIPROCKET_PICKUP_PINCODE || "302001";

let cachedToken: { token: string; expiresAt: number } | null = null;

export function isShiprocketConfigured(): boolean {
  return Boolean(SHIPROCKET_EMAIL && SHIPROCKET_PASSWORD);
}

async function getShiprocketToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.token;
  }
  const res = await fetch(
    "https://apiv2.shiprocket.in/v1/external/auth/login",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: SHIPROCKET_EMAIL,
        password: SHIPROCKET_PASSWORD,
      }),
    }
  );
  if (!res.ok) {
    throw new Error("Shiprocket authentication failed");
  }
  const data = await res.json();
  cachedToken = {
    token: data.token,
    expiresAt: Date.now() + 8 * 24 * 60 * 60 * 1000, // 8 days
  };
  return data.token;
}

export async function checkServiceability(deliveryPincode: string) {
  if (!/^\d{6}$/.test(deliveryPincode)) {
    return { serviceable: false, message: "Enter a valid 6-digit PIN code." };
  }

  if (!isShiprocketConfigured()) {
    return {
      serviceable: true,
      estimatedDays: "3–5 business days",
      courierName: "Shiprocket Standard (Test Mode)",
      mocked: true,
    };
  }

  const token = await getShiprocketToken();
  const url = `https://apiv2.shiprocket.in/v1/external/courier/serviceability/?pickup_postcode=${PICKUP_PINCODE}&delivery_postcode=${deliveryPincode}&weight=1&cod=0`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    return { serviceable: true, estimatedDays: "4–6 business days" };
  }
  const data = await res.json();
  const couriers = data?.data?.available_courier_companies || [];
  if (couriers.length === 0) {
    return {
      serviceable: false,
      message: "Currently not serviceable for this PIN code.",
    };
  }
  const best = couriers[0];
  return {
    serviceable: true,
    estimatedDays: `${best.estimated_delivery_days || "3-5"} days`,
    courierName: best.courier_name,
    mocked: false,
  };
}

export async function createShiprocketOrder(order: {
  orderNumber: string;
  createdAt: Date;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  subtotalInr: number;
  items: { name: string; sku: string; units: number; selling_price: number }[];
}) {
  if (!isShiprocketConfigured()) {
    return {
      shiprocketOrderId: `SR-${order.orderNumber}`,
      shiprocketShipmentId: `SHP-${Date.now()}`,
      awbCode: `AWB${Math.floor(100000000 + Math.random() * 900000000)}`,
      courierName: "Delhivery Surface (Test Mode)",
      trackingUrl: `https://shiprocket.co/tracking/test-${order.orderNumber}`,
      mocked: true,
    };
  }

  const token = await getShiprocketToken();
  const res = await fetch(
    "https://apiv2.shiprocket.in/v1/external/orders/create/adhoc",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        order_id: order.orderNumber,
        order_date: order.createdAt.toISOString().slice(0, 16).replace("T", " "),
        pickup_location: "Primary",
        billing_customer_name: order.customerName,
        billing_last_name: "",
        billing_address: order.address,
        billing_city: order.city,
        billing_pincode: order.pincode,
        billing_state: order.state,
        billing_country: "India",
        billing_email: order.customerEmail,
        billing_phone: order.customerPhone,
        shipping_is_billing: true,
        order_items: order.items,
        payment_method: "Prepaid",
        sub_total: order.subtotalInr,
        length: 35,
        breadth: 28,
        height: 10,
        weight: 1.2,
      }),
    }
  );

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Shiprocket order creation failed: ${err}`);
  }
  const data = await res.json();
  return {
    shiprocketOrderId: String(data.order_id || ""),
    shiprocketShipmentId: String(data.shipment_id || ""),
    awbCode: data.awb_code || "",
    courierName: data.courier_name || "",
    trackingUrl: data.awb_code
      ? `https://shiprocket.co/tracking/${data.awb_code}`
      : "",
    mocked: false,
  };
}
