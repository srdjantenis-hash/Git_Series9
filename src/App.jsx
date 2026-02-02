import { useMemo, useState } from "react";

const defaultAnswers = {
  name: "",
  age: "",
  sex: "",
  height: "",
  currentWeight: "",
  goalWeight: "",
  targetTimeline: "",
  activityLevel: "",
  weeklyExercise: "",
  workouts: [],
  lifestyle: [],
  sleepHours: "",
  stressLevel: "",
  hydration: "",
  dietPreference: "",
  dietRestrictions: [],
  mealPattern: "",
  cookingFrequency: "",
  calorieAwareness: "",
  motivation: "",
  obstacles: [],
  supportSystem: "",
};

const steps = [
  {
    id: "basics",
    title: "Personal basics",
    description: "Help us personalize your calorie targets and coaching.",
    fields: [
      {
        label: "Preferred name",
        name: "name",
        type: "text",
        placeholder: "e.g., Jordan",
      },
      {
        label: "Age",
        name: "age",
        type: "number",
        placeholder: "e.g., 29",
      },
      {
        label: "Sex at birth",
        name: "sex",
        type: "select",
        options: ["", "Female", "Male", "Intersex", "Prefer not to say"],
      },
      {
        label: "Height (cm)",
        name: "height",
        type: "number",
        placeholder: "e.g., 175",
      },
    ],
  },
  {
    id: "goals",
    title: "Goals and timeline",
    description: "Set the direction for your weight journey.",
    fields: [
      {
        label: "Current weight (kg)",
        name: "currentWeight",
        type: "number",
        placeholder: "e.g., 82",
      },
      {
        label: "Goal weight (kg)",
        name: "goalWeight",
        type: "number",
        placeholder: "e.g., 70",
      },
      {
        label: "Target timeline",
        name: "targetTimeline",
        type: "select",
        options: [
          "",
          "I want steady progress",
          "I have a specific date",
          "I just want to start healthy habits",
        ],
      },
      {
        label: "Primary motivation",
        name: "motivation",
        type: "text",
        placeholder: "e.g., more energy, health goals",
      },
    ],
  },
  {
    id: "activity",
    title: "Activity & movement",
    description: "Tell us about your daily movement and workouts.",
    fields: [
      {
        label: "Daily activity level",
        name: "activityLevel",
        type: "select",
        options: [
          "",
          "Mostly sitting",
          "Lightly active (errands, walking)",
          "Active (on your feet most of the day)",
          "Very active (physical job)",
        ],
      },
      {
        label: "Planned exercise per week",
        name: "weeklyExercise",
        type: "select",
        options: ["", "0-1 days", "2-3 days", "4-5 days", "6+ days"],
      },
      {
        label: "Workout types you enjoy",
        name: "workouts",
        type: "multi",
        options: [
          "Walking",
          "Strength training",
          "Yoga / Pilates",
          "Cycling",
          "Running",
          "Group classes",
          "Sports",
        ],
      },
    ],
  },
  {
    id: "lifestyle",
    title: "Lifestyle signals",
    description: "Lifestyle factors help us plan sustainable habits.",
    fields: [
      {
        label: "Lifestyle focus",
        name: "lifestyle",
        type: "multi",
        options: [
          "Busy schedule",
          "Family meals",
          "Frequent travel",
          "Shift work",
          "Sedentary job",
        ],
      },
      {
        label: "Average sleep per night",
        name: "sleepHours",
        type: "select",
        options: ["", "< 5 hours", "5-6 hours", "6-7 hours", "7-8 hours", "8+ hours"],
      },
      {
        label: "Stress level",
        name: "stressLevel",
        type: "select",
        options: ["", "Low", "Moderate", "High"],
      },
      {
        label: "Daily water intake",
        name: "hydration",
        type: "select",
        options: ["", "< 1L", "1-2L", "2-3L", "3L+"],
      },
    ],
  },
  {
    id: "nutrition",
    title: "Nutrition preferences",
    description: "Customize meal plans and tracking prompts.",
    fields: [
      {
        label: "Diet preference",
        name: "dietPreference",
        type: "select",
        options: [
          "",
          "Balanced",
          "High protein",
          "Low carb",
          "Plant-based",
          "Mediterranean",
          "Keto",
        ],
      },
      {
        label: "Dietary restrictions",
        name: "dietRestrictions",
        type: "multi",
        options: [
          "Vegetarian",
          "Vegan",
          "Gluten-free",
          "Dairy-free",
          "Halal",
          "Kosher",
          "No restrictions",
        ],
      },
      {
        label: "Meal pattern",
        name: "mealPattern",
        type: "select",
        options: [
          "",
          "3 meals a day",
          "Smaller meals + snacks",
          "Intermittent fasting",
          "Flexible / varies",
        ],
      },
      {
        label: "Cooking frequency",
        name: "cookingFrequency",
        type: "select",
        options: ["", "Rarely", "1-2x per week", "3-5x per week", "Daily"],
      },
      {
        label: "How familiar are you with calorie tracking?",
        name: "calorieAwareness",
        type: "select",
        options: ["", "New to it", "Some experience", "Very comfortable"],
      },
    ],
  },
  {
    id: "support",
    title: "Support & barriers",
    description: "We will personalize reminders and accountability.",
    fields: [
      {
        label: "Common obstacles",
        name: "obstacles",
        type: "multi",
        options: [
          "Cravings",
          "Emotional eating",
          "Social events",
          "Low energy",
          "Time constraints",
          "Lack of motivation",
        ],
      },
      {
        label: "Support system",
        name: "supportSystem",
        type: "select",
        options: [
          "",
          "I am going solo",
          "Friends/family support me",
          "I want coach check-ins",
          "I want community challenges",
        ],
      },
    ],
  },
];

const stepLabels = steps.map((step, index) => ({
  ...step,
  index,
}));

const totalSteps = stepLabels.length;

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState(defaultAnswers);

  const completion = useMemo(() => {
    const filled = Object.values(answers).filter((value) => {
      if (Array.isArray(value)) {
        return value.length > 0;
      }
      return value !== "";
    }).length;
    return Math.round((filled / Object.keys(defaultAnswers).length) * 100);
  }, [answers]);

  const activeStep = stepLabels[currentStep];

  const handleChange = (name, value) => {
    setAnswers((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleToggle = (name, value) => {
    setAnswers((prev) => {
      const list = new Set(prev[name]);
      if (list.has(value)) {
        list.delete(value);
      } else {
        list.add(value);
      }
      return {
        ...prev,
        [name]: Array.from(list),
      };
    });
  };

  return (
    <div className="app">
      <main className="card">
        <header className="card__header">
          <div>
            <p className="eyebrow">Step {currentStep + 1} of {totalSteps}</p>
            <h1>{activeStep.title}</h1>
            <p className="subtitle">{activeStep.description}</p>
          </div>
          <div className="progress">
            <div className="progress__label">
              <span>Profile completion</span>
              <span>{completion}%</span>
            </div>
            <div className="progress__bar">
              <div
                className="progress__value"
                style={{ width: `${completion}%` }}
              />
            </div>
          </div>
        </header>

        <section className="form">
          {activeStep.fields.map((field) => (
            <div className="field" key={field.name}>
              <label className="field__label" htmlFor={field.name}>
                {field.label}
              </label>

              {field.type === "select" ? (
                <select
                  id={field.name}
                  name={field.name}
                  value={answers[field.name]}
                  onChange={(event) =>
                    handleChange(field.name, event.target.value)
                  }
                >
                  {field.options.map((option) => (
                    <option key={option} value={option}>
                      {option === "" ? "Select an option" : option}
                    </option>
                  ))}
                </select>
              ) : null}

              {field.type === "text" || field.type === "number" ? (
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={answers[field.name]}
                  onChange={(event) =>
                    handleChange(field.name, event.target.value)
                  }
                />
              ) : null}

              {field.type === "multi" ? (
                <div className="pill-group">
                  {field.options.map((option) => {
                    const active = answers[field.name].includes(option);
                    return (
                      <button
                        className={`pill ${active ? "pill--active" : ""}`}
                        key={option}
                        type="button"
                        onClick={() => handleToggle(field.name, option)}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>
          ))}
        </section>

        <footer className="actions">
          <button
            className="ghost"
            type="button"
            onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
            disabled={currentStep === 0}
          >
            Back
          </button>
          <button
            className="primary"
            type="button"
            onClick={() =>
              setCurrentStep((prev) => Math.min(prev + 1, totalSteps - 1))
            }
          >
            {currentStep === totalSteps - 1 ? "Finish onboarding" : "Continue"}
          </button>
        </footer>
      </main>

      <aside className="summary">
        <h2>Your journey snapshot</h2>
        <p>
          We will use these inputs to tailor daily calorie targets, meal logging
          reminders, and motivation nudges.
        </p>
        <div className="summary__grid">
          <div>
            <span className="summary__label">Goal</span>
            <strong>
              {answers.currentWeight && answers.goalWeight
                ? `${answers.currentWeight}kg → ${answers.goalWeight}kg`
                : "Set your target"}
            </strong>
          </div>
          <div>
            <span className="summary__label">Activity</span>
            <strong>{answers.activityLevel || "Tell us your routine"}</strong>
          </div>
          <div>
            <span className="summary__label">Diet focus</span>
            <strong>{answers.dietPreference || "Pick a style"}</strong>
          </div>
          <div>
            <span className="summary__label">Support</span>
            <strong>{answers.supportSystem || "Choose a support"}</strong>
          </div>
        </div>
      </aside>
    </div>
  );
}
