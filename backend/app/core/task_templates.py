TASK_TEMPLATES = {

    "generate_quote": [
        {
            "title": "Prepare Freight Quote",
            "department": "Sales",
            "priority": "High",
            "description": "Prepare freight quotation based on customer requirements.",
        },
        {
            "title": "Check Carrier Pricing",
            "department": "Sales",
            "priority": "High",
            "description": "Collect carrier pricing and transit schedules.",
        },
        {
            "title": "Review Profit Margin",
            "department": "Sales",
            "priority": "Medium",
            "description": "Review pricing and estimated profit margin.",
        },
        {
            "title": "Send Quote to Customer",
            "department": "Sales",
            "priority": "High",
            "description": "Send the approved quotation to the customer.",
        },
    ],

    "create_booking": [
        {
            "title": "Verify Customer Details",
            "department": "Operations",
            "priority": "High",
            "description": "Verify booking and customer information.",
        },
        {
            "title": "Create Booking",
            "department": "Operations",
            "priority": "High",
            "description": "Create booking with shipping line.",
        },
        {
            "title": "Confirm Booking",
            "department": "Operations",
            "priority": "Medium",
            "description": "Send booking confirmation to customer.",
        },
    ],

    "check_tracking": [
        {
            "title": "Check Shipment Status",
            "department": "Operations",
            "priority": "Medium",
            "description": "Retrieve latest shipment tracking status.",
        },
        {
            "title": "Notify Customer",
            "department": "Support",
            "priority": "Medium",
            "description": "Share shipment status with customer.",
        },
    ],

    "request_documents": [
        {
            "title": "Collect Documents",
            "department": "Documentation",
            "priority": "Medium",
            "description": "Collect required shipment documents.",
        },
        {
            "title": "Send Documents",
            "department": "Documentation",
            "priority": "Medium",
            "description": "Share requested documents with customer.",
        },
    ],

    "manual_review": [
        {
            "title": "Manual Review",
            "department": "Support",
            "priority": "Low",
            "description": "Review email manually.",
        },
    ],
}