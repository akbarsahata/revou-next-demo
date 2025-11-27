import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/data/db";
import { eventsRepository } from "@/lib/data/repositories";

// GET /api/events - Get all events
export async function GET() {
  try {
    const events = await eventsRepository.getAll(db);
    return NextResponse.json(events);
  } catch (error) {
    console.error("Error fetching events:", error);
    return NextResponse.json(
      { error: "Failed to fetch events" },
      { status: 500 }
    );
  }
}

// POST /api/events - Create a new event
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, date } = body;

    // Validate required fields
    if (!name || !description || !date) {
      return NextResponse.json(
        { error: "Missing required fields: name, description, date" },
        { status: 400 }
      );
    }

    const eventData = {
      name,
      description,
      date,
    };

    const [newEvent] = await eventsRepository.create(db, eventData);
    return NextResponse.json(newEvent, { status: 201 });
  } catch (error) {
    console.error("Error creating event:", error);
    return NextResponse.json(
      { error: "Failed to create event" },
      { status: 500 }
    );
  }
}