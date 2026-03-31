const mongoose = require("mongoose");
const LearnModule = require("../models/learnModule.model");
require("dotenv").config();

async function checkModules() {
    await mongoose.connect(process.env.MONGO_URI);
    const modules = await LearnModule.find();
    console.log("Existing Modules:");
    modules.forEach(m => console.log(`- ${m.title} (slug: ${m.slug}) [_id: ${m._id}]`));
    process.exit();
}

checkModules();
