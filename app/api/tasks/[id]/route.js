import { NextResponse } from "next/server";
import connectDB from "../../../../lib/db";
import Task from "../../../../models/Task";

// -------------------- UPDATE TASK --------------------
export async function PUT(req, context) {
  try {
    // Connect to DB
    await connectDB();
    console.log("✅ DB connected (PUT)");

    // Unwrap params
    const params = await context.params;
    const { id } = params;
    console.log("🆔 Task ID:", id);

    // Get request body
    const body = await req.json();
    console.log("📨 Update body:", body);

    // Update task
    const updatedTask = await Task.findByIdAndUpdate(id, body, { new: true });
    console.log("✅ Task updated:", updatedTask);

    return NextResponse.json(updatedTask);
  } catch (error) {
    console.error("❌ PUT error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// -------------------- DELETE TASK --------------------
export async function DELETE(req, context) {
  try {
    // Connect to DB
    await connectDB();
    console.log("✅ DB connected (DELETE)");

    // Unwrap params
    const params = await context.params;
    const { id } = params;
    console.log("🆔 Task ID to delete:", id);

    // Delete task
    const deletedTask = await Task.findByIdAndDelete(id);

    if (!deletedTask) {
      console.log("⚠️ Task not found");
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    console.log("🗑️ Task deleted:", deletedTask);
    return NextResponse.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error("❌ DELETE error:", error.message);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}




