const React = require('react');

module.exports = new Proxy({}, {
    get: () => {
        return (props) => React.createElement('svg', props, null);
    }
});
