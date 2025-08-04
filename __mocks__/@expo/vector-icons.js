const React = require("react");
const { View } = require("react-native");

const Icon = ({ name, size, color, testID }) => {
  return <View testID={testID || name} />;
};

module.exports = {
  Ionicons: Icon,
  createIconSet: () => Icon,
};
