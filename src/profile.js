function createProfile(name, role, bio) {
  return { name, role, bio };
}

function formatProfile(profile) {
  return [
    `名前: ${profile.name}`,
    `役割: ${profile.role}`,
    `自己紹介: ${profile.bio}`,
  ].join("\n");
}

const profile = createProfile(
  "GitHub 太郎",
  "ハンズオン参加者",
  "GitHub の使い方を練習しています。"
);

console.log(formatProfile(profile));

module.exports = { createProfile, formatProfile };
