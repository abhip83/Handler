export type EmailCategory =
  | "quote_request"
  | "booking_request"
  | "shipment_status"
  | "document_request"
  | "unrelated";

export type Email = {
  id: string;
  sender: string;
  recipient: string;
  subject: string;
  body: string;
  status: string;
  category: EmailCategory;
  confidence: number;
  customer_name: string | null;
  origin: string | null;
  destination: string | null;
  container_type: string | null;
  cargo_description: string | null;
  cargo_weight: string | null;
  quantity: string | null;
  pickup_date: string | null;
  delivery_date: string | null;
  shipping_line: string | null;
  incoterm: string | null;
  special_instructions: string | null;
  action: string | null;
  department: string | null;
  priority: string | null;
  automation_level: string | null;
  decision_reason: string | null;
  received_at: string;
};
