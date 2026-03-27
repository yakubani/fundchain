import React, { useState } from "react";

const CreateCampaign = () => {

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [goal, setGoal] = useState("");
  const [description, setDescription] = useState("");
  const [milestones, setMilestones] = useState([""]);

  const handleMilestoneChange = (index, value) => {

    const updated = [...milestones];
    updated[index] = value;
    setMilestones(updated);

  };

  const addMilestone = () => {
    setMilestones([...milestones, ""]);
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!title || !category || !goal || !description) {
      alert("Please fill all fields");
      return;
    }

    const campaign = {
      title,
      category,
      goal,
      description,
      milestones
    };

    console.log("New Campaign:", campaign);

    alert("Campaign created successfully! (Frontend only)");

    setTitle("");
    setCategory("");
    setGoal("");
    setDescription("");
    setMilestones([""]);

  };

  return (

    <div className="min-h-screen bg-black text-white px-6 py-10">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold mb-10">
          Create Campaign
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Title */}

          <div>

            <label className="block mb-2 text-gray-400">
              Campaign Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg"
              placeholder="Enter campaign title"
            />

          </div>

          {/* Category */}

          <div>

            <label className="block mb-2 text-gray-400">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg"
            >

              <option value="">Select category</option>
              <option>Technology</option>
              <option>Education</option>
              <option>Health</option>
              <option>Environment</option>
              <option>Art</option>
              <option>Community</option>

            </select>

          </div>

          {/* Goal */}

          <div>

            <label className="block mb-2 text-gray-400">
              Funding Goal (ETH)
            </label>

            <input
              type="number"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg"
              placeholder="Enter funding goal"
            />

          </div>

          {/* Description */}

          <div>

            <label className="block mb-2 text-gray-400">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg"
              rows="4"
              placeholder="Describe your campaign"
            />

          </div>

          {/* Milestones */}

          <div>

            <label className="block mb-3 text-gray-400">
              Milestones
            </label>

            {milestones.map((m, index) => (

              <input
                key={index}
                type="text"
                value={m}
                onChange={(e) =>
                  handleMilestoneChange(index, e.target.value)
                }
                className="w-full p-3 bg-gray-900 border border-gray-700 rounded-lg mb-3"
                placeholder={`Milestone ${index + 1}`}
              />

            ))}

            <button
              type="button"
              onClick={addMilestone}
              className="text-blue-400 hover:underline"
            >
              + Add Milestone
            </button>

          </div>

          {/* Submit */}

          <button
            type="submit"
            className="w-full bg-blue-600 py-3 rounded-lg hover:bg-blue-700 font-semibold"
          >
            Create Campaign
          </button>

        </form>

      </div>

    </div>

  );

};

export default CreateCampaign;