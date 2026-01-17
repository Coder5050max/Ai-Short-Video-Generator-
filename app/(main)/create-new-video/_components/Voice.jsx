import React, { useState } from 'react'
const voiceOptions = [
  {
    value: "af_sarah",
    name: "🇺🇸 Sarah (Female)",
  },
  {
    value: "af_sky",
    name: "🇺🇸 Sky (Female)",
  },
  {
    value: "am_adam",
    name: "🇺🇸 Adam (Male)",
  },
  {
    value: "hf_alpha",
    name: "🇮🇳 Alpha (Female)",
  },
  {
    value: "hf_beta",
    name: "🇮🇳 Beta (Female)",
  },
  {
    value: "hm_omega",
    name: "🇮🇳 Omega (Male)",
  },
  {
    value: "hm_psi",
    name: "🇮🇳 Psi (Male)",
  },
  {
    value: "am_echo",
    name: "🇺🇸 Echo (Male)",
  },
  {
    value: "am_eric",
    name: "🇺🇸 Eric (Male)",
  },
  {
    value: "am_fenrir",
    name: "🇺🇸 Fenrir (Male)",
  },
  {
    value: "am_liam",
    name: "🇺🇸 Liam (Male)",
  },
  {
    value: "am_michael",
    name: "🇺🇸 Michael (Male)"
  },
  {
    value: "am_onyx",
    name: "🇺🇸 Onyx (Male)"
  }
];

function Voice({ onHandleInputChange }) {
  const [selectedVoice, setSelectedVoice] = useState("");

  return (
    <div className="mt-5">
      <h2>Video Voice</h2>
      <p className="text-sm text-gray-400 mb-1">Select the voice for your video</p>
      <div className="flex flex-wrap gap-2">
        {voiceOptions.map((option, index) => (
          <button
            key={option.value}
            className={`
              p-2 rounded border 
              ${selectedVoice === option.value 
                ? 'bg-blue-600 text-white border-blue-600' 
                : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-100 border-gray-300 dark:border-gray-600'
              } 
              hover:border-blue-400
            `}
            onClick={() => {
              setSelectedVoice(option.value);
              onHandleInputChange('voice', option.value);
            }}
            type="button"
          >
            {option.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Voice
