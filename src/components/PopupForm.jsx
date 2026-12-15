import VueIsland from './VueIsland.jsx';
import InquiryForm from '../vue/InquiryForm.vue';

// The pop-up's form, split into its own chunk so Vue and the form code are not part of the
// first download on every page. InquiryContext loads it in the background once the page is idle.
export default function PopupForm(props) {
  return <VueIsland component={InquiryForm} props={props} />;
}
