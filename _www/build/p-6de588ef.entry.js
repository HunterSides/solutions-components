import { r as registerInstance, c as createEvent, g as getElement } from './p-1bcf73b8.js';
import { s as state } from './p-1faf6b51.js';
import { c as getFeatureServices, d as getSpatialReferenceInfo } from './p-bf924633.js';
import './p-292d657b.js';
import './p-766e3577.js';
import './p-c71ad298.js';
import './p-e9c4f463.js';
import './p-0d41a6a1.js';
import './p-7bf32c30.js';

const StoreManager = class {
    constructor(hostRef) {
        registerInstance(this, hostRef);
        this.stateLoaded = createEvent(this, "stateLoaded", 7);
    }
    get el() { return getElement(this); }
    //--------------------------------------------------------------------------
    //
    //  Properties (public)
    //
    //--------------------------------------------------------------------------
    /**
     * Contains source json as a string
     *
     */
    value = "";
    /**
     * Templates for the current solution
     */
    templates = [];
    /**
     * Credentials for requests
     */
    authentication;
    //--------------------------------------------------------------------------
    //
    //  Lifecycle
    //
    //--------------------------------------------------------------------------
    connectedCallback() {
        // Handle an initial value
        this._handleValueChange(this.value);
        // Set up an oberver to watch for changes to the value attribute
        this._initValueObserver();
    }
    /**
     * Renders the component.
     */
    render() {
        return (null);
    }
    //--------------------------------------------------------------------------
    //
    //  Events
    //
    //--------------------------------------------------------------------------
    stateLoaded;
    //--------------------------------------------------------------------------
    //
    //  Public Methods (async)
    //
    //--------------------------------------------------------------------------
    /**
     * Returns the store info for the supplied property name.
     *
     * @param propName Name of the property to return
     */
    async getStoreInfo(propName) {
        return Promise.resolve(state.getStoreInfo(propName));
    }
    //--------------------------------------------------------------------------
    //
    //  Private Methods
    //
    //--------------------------------------------------------------------------
    _valueObserver;
    /**
     * Loads a store when supplied with a non-empty value.
     *
     * @param newValue New store value to load
     */
    _handleValueChange(newValue) {
        if (newValue !== "") {
            const solutionData = JSON.parse(newValue);
            state.setStoreInfo("solutionData", solutionData);
            const services = getFeatureServices(solutionData.templates);
            state.setStoreInfo("featureServices", services);
            state.setStoreInfo("spatialReferenceInfo", getSpatialReferenceInfo(services, solutionData));
            this.templates = solutionData.templates;
            this.stateLoaded.emit(state);
        }
    }
    /**
     * Initialize the observer that will monitor and respond to changes in the value.
     * When we get a new value we are dealing with a new solution and need to fetch the item's data and load the state.
     */
    _initValueObserver() {
        this._valueObserver = new MutationObserver(ml => {
            ml.some(mutation => {
                const newValue = mutation.target[mutation.attributeName];
                if (mutation.type === 'attributes' && mutation.attributeName === "value" && newValue !== mutation.oldValue) {
                    this._handleValueChange(newValue);
                    return true;
                }
            });
        });
        this._valueObserver.observe(this.el, { attributes: true, attributeOldValue: true });
    }
};

export { StoreManager as store_manager };

//# sourceMappingURL=p-6de588ef.entry.js.map